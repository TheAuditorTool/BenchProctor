CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = collect_window.cpp enrich_config.cpp fetch_snapshot.cpp load_report.cpp prune_connector.cpp resolve_profile.cpp retry_queue.cpp server_main.cpp
TARGET  = retry_queue

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
