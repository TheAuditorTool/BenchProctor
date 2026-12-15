CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp compact_digest.cpp compact_window.cpp format_summary.cpp normalize_digest.cpp render_batch.cpp server_main.cpp summarize_ledger.cpp trace_collect.cpp
TARGET  = trace_collect

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
