CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp archive_ledger.cpp collect_ledger.cpp enrich_manifest.cpp fetch_summary.cpp knowledge_search.cpp normalize_manifest.cpp publish_escalation.cpp server_main.cpp validate_schedule.cpp
TARGET  = knowledge_search

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
