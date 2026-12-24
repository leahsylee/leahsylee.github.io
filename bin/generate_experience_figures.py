"""Build the portfolio plots with Python and Matplotlib (tested on 3.10.8).

    python bin/generate_experience_figures.py

The public data are aggregate measurements. No internship files are needed.
"""
from pathlib import Path

import matplotlib as mpl

mpl.use("Agg")
from matplotlib import pyplot as plt

OUT = Path(__file__).resolve().parents[1] / "assets/img/figures"
NAVY, GRAY = "#163a6b", "#bfc7d0"
INK = "#20252b"


def axes_style(ax):
    ax.set_axisbelow(True)
    ax.grid(axis="y", linewidth=0.55, color="#dedfe1")
    ax.tick_params(axis="x", length=0, pad=7)
    ax.tick_params(axis="y", direction="out", length=3)
    ax.spines[["top", "right"]].set_visible(False)


def save(fig, filename):
    fig.savefig(OUT / f"{filename}.svg", metadata={"Date": None},
                bbox_inches="tight", pad_inches=0.12)
    plt.close(fig)


def comparison(filename, labels, values, ylabel, ticks, colors=(GRAY, NAVY)):
    fig, ax = plt.subplots(figsize=(5.2, 3.05))
    axes_style(ax)
    bars = ax.bar(labels, values, width=0.48, color=colors, edgecolor=INK, linewidth=0.6)
    ax.set_xlim(-0.58, 1.58)
    ax.set_yticks(ticks)
    ax.set_ylim(0, ticks[-1])
    ax.set_ylabel(ylabel, labelpad=8)
    ax.bar_label(bars, fmt="%g", padding=3)
    save(fig, filename)


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True, parents=True)
    mpl.rcParams.update({"svg.hashsalt": "leahlee", "font.family": "DejaVu Sans",
                         "font.size": 12, "axes.linewidth": 0.7, "axes.edgecolor": INK,
                         "axes.labelcolor": INK, "text.color": INK,
                         "xtick.color": INK, "ytick.color": INK})
    # One lookup, entry or click counts as one action for ten simulated records.
    comparison("trial-tracking", ["Manual review", "With tracking tool"],
               [33 + 30, 10 + 5], "Manual actions", range(0, 81, 20))
    comparison("pressure", ["Original", "Revised"], [30, 2.45],
               "Pressure nonuniformity (%)", range(0, 36, 5))
