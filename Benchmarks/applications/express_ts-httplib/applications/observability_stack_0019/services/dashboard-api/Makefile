CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = dashboard_query.cpp format_trace.cpp load_receipt.cpp normalize_header.cpp prune_summary.cpp resolve_digest.cpp rotate_threshold.cpp server_main.cpp summarize_roster.cpp
TARGET  = dashboard_query

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
