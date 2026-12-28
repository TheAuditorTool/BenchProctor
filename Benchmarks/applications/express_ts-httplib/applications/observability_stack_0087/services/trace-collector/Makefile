CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lcurl -lxml2 -pthread
SOURCES = archive_threshold.cpp collect_summary.cpp compact_sample.cpp fetch_index.cpp merge_header.cpp merge_policy.cpp merge_record.cpp server_main.cpp trace_collect.cpp
TARGET  = trace_collect

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
