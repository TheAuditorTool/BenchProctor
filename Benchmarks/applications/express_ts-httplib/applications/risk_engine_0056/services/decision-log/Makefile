CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = audit_summary.cpp decision_record.cpp export_case.cpp fetch_schedule.cpp prune_digest.cpp reconcile_snapshot.cpp server_main.cpp validate_decision.cpp
TARGET  = decision_record

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
