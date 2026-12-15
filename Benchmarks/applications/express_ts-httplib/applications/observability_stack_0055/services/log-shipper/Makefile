CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = build_trace.cpp compact_alert.cpp log_ship.cpp merge_metric.cpp merge_window.cpp publish_index.cpp server_main.cpp summarize_threshold.cpp validate_header.cpp
TARGET  = log_ship

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
