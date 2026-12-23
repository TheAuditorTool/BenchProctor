CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lxml2 -pthread
SOURCES = annotate_schedule.cpp archive_header.cpp compact_index.cpp export_report.cpp log_ship.cpp resolve_trace.cpp server_main.cpp summarize_sample.cpp
TARGET  = log_ship

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
