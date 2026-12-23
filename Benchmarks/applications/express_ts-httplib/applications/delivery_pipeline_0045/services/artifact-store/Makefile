CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp artifact_publish.cpp audit_bundle.cpp enrich_checkpoint.cpp merge_canary.cpp render_ledger.cpp server_main.cpp summarize_config.cpp verify_roster.cpp
TARGET  = artifact_publish

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
