# 🧠 PathMind Learn

> **Stop guessing what to learn next. PathMind builds a personalized Skill DNA and continuously recommends the next best step toward your goal.**

PathMind Learn is an adaptive personalized learning platform that analyzes a learner's current skills, identifies knowledge gaps and hidden prerequisites, and generates a dynamic learning path toward a selected career or learning goal.

Instead of following a fixed course sequence, PathMind continuously adapts the learning journey based on the learner's skill level, progress, prerequisites, available time, and target completion date.

---

## ✨ Key Features

### 🎯 Personalized Learning Path

PathMind creates a customized learning journey based on:

- Current skill level
- Learning goal
- Existing knowledge
- Subjects or technologies to learn
- Target completion date
- Available learning time per day
- User preferences

The learning plan is designed to recommend the **next best skill or topic** rather than overwhelming the learner with an entire curriculum.

---

### 🧬 Skill DNA

The **Skill DNA** is the core visualization of the platform.

It represents:

- Skills already mastered
- Skills currently being developed
- Skills not yet assessed
- Missing prerequisites
- Required skill dependencies
- Optional or helpful skills
- Relationships between skills

The interactive skill graph helps learners understand the path between their current knowledge and their target goal.

---

### 🔍 Hidden Prerequisite Detection

PathMind automatically identifies important concepts that may not have been explicitly included in the user's learning request.

For example:

> A learner may want to learn **Spring Boot**, but PathMind can identify foundational concepts such as:

- Java Syntax Basics
- Object-Oriented Programming
- Abstraction
- Encapsulation
- Polymorphism
- SQL Fundamentals
- REST API Design
- Testing
- Spring Security
- Authentication and Authorization

These missing concepts can then be incorporated into the learning path.

---

### 📊 Adaptive Skill Assessment

Users can rate their current skill level and provide information about their experience.

The system uses this information to classify skills into states such as:

- ⚪ Not Assessed
- 🔴 Just Starting
- 🟡 Building Confidence
- 🟢 Solid Grasp

This allows the learning path to adapt according to the learner's actual knowledge rather than assuming every learner starts from the same point.

---

### 📈 Progress Tracking

PathMind provides an overview of the learner's progress, including:

- Overall learning progress
- Skills mastered
- Skills assessed
- Missing skills
- Remaining work
- Estimated completion
- Current learning pace

---

### 🧭 Next Best Step Recommendation

Rather than showing a large list of topics, PathMind focuses on recommending the most valuable next action.

The recommendation can consider:

- Skill dependencies
- Missing prerequisites
- Current mastery
- Learning progress
- Target goal
- Available time
- Target completion date

This helps learners answer one simple question:

> **What should I learn next?**

---

### ⚠️ Skill Gap Analysis

The Skill Gap section highlights the difference between:

- The learner's current skills
- The skills required to reach the target goal

It helps identify:

- Missing foundations
- Knowledge bottlenecks
- Critical prerequisites
- Skills that may block future progress

---

### 🔄 Adaptive Plan Updates

Learning plans are not static.

When the system discovers new prerequisites, missing skills, or changes in dependencies, the learning path can be updated.

The **How Your Plan Has Changed** section provides a grouped history of significant plan updates, such as:

- Missing foundations discovered
- Prerequisites added
- Learning order adjusted
- Skill dependencies updated
- Recommendations recalculated

To avoid unnecessary clutter, related changes should be grouped into a single meaningful event.

---

### 🎛️ Calibration

The Calibration feature allows learners to update their information over time.

Users can modify:

- Target completion date
- Available learning time
- Skill confidence
- Learning constraints

The platform can then recalculate the learning plan based on the updated information.

---

## 🖥️ Application Pages

### 🏠 Dashboard

The Dashboard provides a high-level overview of the learning journey.

It includes:

- Overall progress
- Current learning status
- Skills mastered
- Missing prerequisites
- Recommended next step
- Learning pace
- Upcoming learning tasks
- Plan health

The Dashboard is designed to provide a quick answer to:

> **Where am I, and what should I do next?**

---

### 🧬 Skill DNA

The Skill DNA page provides detailed analysis of the learner's knowledge structure.

It includes:

- Overall skill summary
- Interactive skill graph
- Skill dependencies
- Prerequisite relationships
- Missing skills
- Node details
- Plan-change history

The Skill DNA answers:

> **What do I know, what am I missing, and why is each skill part of my learning path?**

---

### 📚 Learning Plan

The Learning Plan organizes recommended learning activities into a structured journey.

It can include:

- Recommended skill order
- Learning milestones
- Estimated effort
- Prerequisites
- Upcoming tasks
- Completion progress

---

### ⚠️ Skill Gaps

The Skill Gaps section focuses specifically on knowledge deficiencies and missing prerequisites.

Users can identify:

- Critical missing foundations
- Required skills
- Dependency bottlenecks
- Optional supporting skills

---

### 🎯 Calibration

The Calibration page allows users to refine their learning profile and update constraints.

This ensures the learning plan remains realistic and personalized.

---

## 🧠 How PathMind Works

```text
                    ┌──────────────────────┐
                    │    User Profile      │
                    │                      │
                    │ • Current Skills     │
                    │ • Learning Goal      │
                    │ • Available Time     │
                    │ • Target Date        │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │   Skill Assessment   │
                    │                      │
                    │ Determine learner's  │
                    │ current knowledge    │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │ Prerequisite Engine  │
                    │                      │
                    │ Discover required    │
                    │ and hidden skills    │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │      Skill DNA       │
                    │                      │
                    │ Build relationships  │
                    │ between all skills   │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │ Recommendation Engine│
                    │                      │
                    │ Select the next      │
                    │ best learning step   │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │ Adaptive Learning    │
                    │        Plan          │
                    └──────────────────────┘
