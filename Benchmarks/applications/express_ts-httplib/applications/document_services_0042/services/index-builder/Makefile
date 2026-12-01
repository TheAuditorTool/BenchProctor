CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp audit_roster.cpp fetch_ledger.cpp format_config.cpp format_report.cpp httplib_impl.cpp prune_digest.cpp reconcile_manifest.cpp search_index.cpp server_main.cpp
TARGET  = search_index

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
