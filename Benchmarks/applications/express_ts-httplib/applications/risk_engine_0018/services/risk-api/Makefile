CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = compact_digest.cpp compact_schedule.cpp load_rule.cpp merge_case.cpp merge_decision.cpp resolve_snapshot.cpp risk_score.cpp server_main.cpp
TARGET  = risk_score

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
