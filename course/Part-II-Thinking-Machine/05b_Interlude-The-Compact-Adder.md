## Interlude III: The Compact Adder (Optional)

---

### A Note from the Instructor

Module 5 left you with two working machines: a full adder you can read at a glance, and a ripple-carry adder made of four of them. They are honest builds. Every gate is visible, every wire traceable, and when something misbehaves you can stand over the circuit and watch it happen.

They are also enormous. The 4-bit adder sprawls across some sixty blocks of platform, and all it does is add. The machine we are heading toward needs subtraction, logic lanes, a selector, and status flags besides, and if every piece stays at teaching scale, walking the finished computer will be a hike.

Interlude I introduced compact gates: the same Boolean logic, folded tighter. This interlude applies that skill to a whole machine, and picks up a second idea on the way, one that real hardware leans on constantly: the **bit-slice**.

Like the other interludes, this one is optional. Nothing in Modules 6 through 9 requires the compact build. But it earns its keep, and by the end you will know exactly what it costs.

---

### The rules of the game

Before compacting anything, we should restate what we are allowed to touch.

Interlude I's Rule of Abstraction said it once: a logic gate is defined by its **truth table**, not by its internal layout. The same rule holds for a whole adder. The full adder's contract is its eight rows from Lesson 5.2, and any build that answers all eight rows correctly *is* a full adder. The layout is ours to fold.

What stays fixed is the kind of logic we build with. Everything in this interlude is made of parts you already trust:

-   A **redstone torch** is an inverter. A torch reading a block with several inputs is a NOR gate. This is real digital logic; the Apollo Guidance Computer was built entirely from NOR gates.
-   **Dust lines merging** are an OR. Two signals joining on the same wire is a real technique in electronics too.
-   That is the whole parts list. No comparators, no pistons, nothing that leans on the strange corners of Minecraft physics.

So the compact adder is the same technology as the big one, synthesized differently: fewer gate *shapes*, packed closer, with the torch doing most of the work. There is a deeper kind of compaction in the redstone world that computes with signal strengths instead of gates. It is genuinely clever, and it is not digital logic in the sense this course means, so we hold it until the end of Part II, where we can draw the line properly.

One consequence of the rule is worth saying out loud: **the schematic does not change.** The CircuitVerse diagram for the compact adder is the diagram you already drew in Module 5, because the logic is the logic. Only the Minecraft layout is new. If that feels like a technicality, it is the entire point of this interlude.

---

### The compact slice

Here is one bit of the adder, rebuilt tight.

<div align="center"><img src="https://media.githubusercontent.com/media/fielding/redstone-university/main/assets/images/05b_compact-full-adder_minecraft.png" alt="Compact Full Adder Minecraft Build" width="512px"/><br/><em>Figure: The compact full adder, set to the same `1 + 1 + 0` as Module 5's build: both input lamps lit, Sum dark, Carry-Out glowing.</em></div><br/>

The footprint is about five blocks wide. Module 5's full adder, the one built to be read, is roughly three times that. Same eight rows, one third the land.

Set the two builds side by side and be honest about what you see: the big one explains itself, and this one doesn't. There is no XOR shape to point at, no AND-then-OR carry path to trace with your eyes. The gates are still there, but they have been dissolved into torch-and-dust NOR logic and packed against each other, sharing support blocks the way compact circuits do.

#### Reading the slice

<div align="center"><img src="https://media.githubusercontent.com/media/fielding/redstone-university/main/assets/images/05b_compact-full-adder-halves_minecraft.png" alt="Compact Full Adder, colored by half" width="512px"/><br/><em>Figure: The compact build in Module 5's anatomy colors: blue for the first half adder, amber for the second, white for the spine between them.</em></div><br/>

The colors are the map, and they are the same map as Module 5's colored figure: blue is the first half adder, amber is the second, and the white row running east-west between them is the slice's spine, where CarryIn enters and CarryOut leaves.

Start in the blue half. `A` and `B` arrive from the levers on two parallel dust rails, and each rail runs into a block with a standing torch on top. Those two torches are Interlude I's inverter doing its plainest job: they hold $\neg A$ and $\neg B$. The wall torches wrapped around the center column combine the signals in reach so the column's output is on exactly when one input is on and the other is off. That is $A \oplus B$, synthesized from inverters and NORs; no XOR shape survives the folding, but the truth table does.

The blue half's carry costs nothing extra. One wall torch hangs off the core's south face, placed so it lights exactly when both inputs are on: $A \land B$, the first half adder's carry, a by-product of the same torch cluster that computed the XOR.

Now the spine. CarryIn enters from the west, on the lever that doubles as its own indicator lamp, rides the spine, and drops onto the amber half's west rail. Look at where things landed: the amber half receives CarryIn on the same rail where the blue half received `A`, and it receives $A \oplus B$ on the same rail where the blue half received `B`. The second half adder is the first one stamped again, fed different signals. The slice-and-stamp idea, which this interlude is about to apply to the whole adder, is already at work inside one bit of it.

So the amber half needs no new explanation. Its standing-torch pair inverts its two inputs, its core computes their XOR, which is $P \oplus CarryIn$, the finished Sum on its way south to the Sum lamp, and its own free carry torch lights when both of its inputs are on: $P \land CarryIn$, the propagate case from Lesson 5.1.

That leaves the OR from the full-adder diagram, and you have already met it: both carry torches face the spine, and both feed the same dust run along its top. Two signals merging on one wire is the OR, exactly as Interlude I said. Whichever torch lights, the spine carries the verdict east and down into the Carry-Out lamp.

Count what you walked past: thirteen torches, two dozen dust, and nothing the course hasn't already named. Both half adders and the OR from Lesson 5.1 are all still here. Nothing was removed, only the spacing.

<div align="center"><img src="https://media.githubusercontent.com/media/fielding/redstone-university/main/assets/images/05b_compact-full-adder-aerial_minecraft.png" alt="Compact Full Adder (top-down)" width="512px"/><br/><em>Figure: The compact slice from directly above, the build-from view: every torch and dust position readable.</em></div><br/>

#### Lab: build and interrogate the slice

1.  Build the compact slice from the top-down figure. You are not designing this circuit; you are reading someone else's layout and reproducing it faithfully, which is its own engineering skill and a common one.
2.  Now prove it. Walk **all eight rows** of the full adder truth table from Lesson 5.2, exactly as you did for the big build. Not a sample. All eight.

| A | B | CarryIn | Sum | CarryOut |
| :---: | :---: | :---: | :---: | :---: |
| `0` | `0` | `0` | `0` | `0` |
| `0` | `0` | `1` | `1` | `0` |
| `0` | `1` | `0` | `1` | `0` |
| `0` | `1` | `1` | `0` | `1` |
| `1` | `0` | `0` | `1` | `0` |
| `1` | `0` | `1` | `0` | `1` |
| `1` | `1` | `0` | `0` | `1` |
| `1` | `1` | `1` | `1` | `1` |

The full sweep mattered less for the big build, because there you could also verify by reading: every gate visible, every intermediate testable. Here the layout can no longer vouch for itself. A compact circuit with a single dead torch does not fail loudly; it produces a plausible-looking near-adder that gets six or seven rows right. The truth table is the only witness left, so you call all eight of them.

That is the real price of compaction, and it is worth internalizing now: **you traded away the ability to debug by looking.** From here on, confidence comes from testing, not from tracing.

---

### The stamp: from slice to adder

Now the second idea, and it is the bigger one.

Look at what you just built. It has `A` and `B` coming in one side, `Sum` leaving the other, `CarryIn` on one end and `CarryOut` on the opposite end. It is a compact full adder *shaped like a column*, with every connection placed so that an identical column can stand immediately beside it, carry output meeting carry input.

Hardware engineers call a unit like this a **bit-slice**: one bit's worth of a machine, designed so the multi-bit machine is just the same slice repeated. Build the slice once, test it to death, then stamp.

<div align="center"><img src="https://media.githubusercontent.com/media/fielding/redstone-university/main/assets/images/05b_compact-rca_minecraft.png" alt="Compact Ripple-Carry Adder Minecraft Build" width="512px"/><br/><em>Figure: The compact 4-bit ripple-carry adder, four identical slices at a five-block pitch, computing the `5 + 3` from Lesson 5.1. The first slice keeps the adder's color; its three stamps are grayed, same as Module 5's big build.</em></div><br/>

#### Lab: stamp the adder

1.  Strip the slice of its test harness first. The CarryIn lever with its lamp and the CarryOut lamp belong to the finished adder, not to every slice. What you stamp is everything else: the two rails, the two half-adder cores, and the spine row between them.
2.  Place four copies at a **five-block pitch**, so two empty columns separate neighboring cores. The least-significant slice goes on the same side as Module 5's: the carry is born there and ripples toward the most-significant end.
3.  Bridge each boundary with the two-cell dust hand-off on the spine: the merged carry steps down off one slice and into the next slice's west rail. That is the same rail the standalone build fed from its CarryIn lever, so no adapter logic is needed. CarryOut leaves each slice exactly where the next slice expects its CarryIn, which is the whole reason the slice was shaped this way.
4.  Re-attach the harness at the ends only: the CarryIn lever and its lamp on the least-significant end, the CarryOut lamp on the most-significant end. Module 6 has plans for that CarryIn terminal, and they apply to this build too.
5.  Verify with the same experiment table you used in Lesson 5.2, and add the worst case: `1111 + 0001`, the addition whose carry crosses every slice. If any slice's stamp or any carry hand-off is wrong, this is the test that says so.

<div align="center"><img src="https://media.githubusercontent.com/media/fielding/redstone-university/main/assets/images/05b_compact-rca-aerial_minecraft.png" alt="Compact 4-bit RCA (top-down)" width="512px"/><br/><em>Figure: The stamped adder from directly above, the build-from view for this lab. The first slice keeps its color, its three stamps are grayed, and the two-cell dust hand-offs on the spine are the only wiring that isn't part of a slice.</em></div><br/>

<div align="center"><img src="https://media.githubusercontent.com/media/fielding/redstone-university/main/assets/images/05b_rca-size-comparison_minecraft.png" alt="Compact vs. legible ripple-carry adder" width="512px"/><br/><em>Figure: The two 4-bit adders at the same scale, both showing the `5 + 3` from Lesson 5.1, gold full-adder slice at the least-significant end of each. The compact build is a third the width.</em></div><br/>

#### What did not change

It is tempting to file the compact adder as a different, better machine. It isn't, and the ways it isn't are the lesson:

-   **Same logic.** Eight rows per slice, the same eight rows.
-   **Same architecture.** It is still a ripple-carry adder. The carry still enters at the least-significant slice and still ripples across all four, one slice at a time.
-   **Same speed.** Compaction shortened the wires, not the dependency. The last Sum bit still waits for every carry before it.

Footprint changed. Nothing else did. When Module 6 pushes on the adder's limits, every word of it will apply to both builds equally.

---

### The workbench and the part

So which adder does the course use from here?

**The big one,** and for workflow reasons rather than sentimental ones. Modules 6 through 9 keep modifying the adder: Module 6 teaches it to subtract, Module 7 reads its results, Module 9 wires it into the ALU beside three other lanes. Every one of those changes is designed, built, and debugged on the legible machine, because the legible machine is the one that lets you watch a change fail.

The compact build serves a different role. It is what you make *after* a design stops changing: the packaged part, verified against the same truth table, for when you need the function in less space. Design on the workbench, then compress the finished thing. Real hardware works the same way, and at the close of Part II, once the whole ALU has stopped changing, we will compress *it*: the slice will grow to carry a full ALU bit, and the stamping will go vertical.

If you build the compact adder now, keep it. It is a preview of what your whole computer will eventually feel like: dense, verified, and trusted for reasons the eye can no longer supply.

---

### Conclusion

Two things came out of this interlude.

The first is a machine: a 4-bit adder at a third the size, answering the same tables, built from nothing but the gates this course already taught.

The second is a discipline. Compaction trades away visual debugging, and the truth table absorbs the load. That trade runs all through real engineering, where nobody can see the gates anyway: a chip designer's circuit is verified by test vectors, not by squinting at the silicon. Your eight-row walk around the compact slice was a small, honest version of exactly that.

The slice-and-stamp move comes back at the end of Part II, at full ALU scale. Between now and then, the big adder is the star. Module 6 starts by breaking it.
