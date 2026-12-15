CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp compact_receipt.cpp compact_summary.cpp fetch_roster.cpp format_decision.cpp prune_roster.cpp resolve_manifest.cpp rotate_screening.cpp screening_run.cpp server_main.cpp
TARGET  = screening_run

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
