CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = archive_report.cpp audit_checkpoint.cpp cycle_count.cpp enrich_allocation.cpp format_window.cpp render_snapshot.cpp resolve_summary.cpp server_main.cpp
TARGET  = cycle_count

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
