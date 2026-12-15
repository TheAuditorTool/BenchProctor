CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp audit_roster.cpp compact_bundle.cpp prune_summary.cpp render_manifest.cpp server_main.cpp stock_adjust.cpp summarize_schedule.cpp validate_config.cpp verify_ledger.cpp
TARGET  = stock_adjust

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
