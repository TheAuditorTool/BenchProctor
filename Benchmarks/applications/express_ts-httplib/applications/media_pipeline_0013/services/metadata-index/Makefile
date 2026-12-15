CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lrabbitmq -pthread
SOURCES = collect_schedule.cpp export_record.cpp fetch_policy.cpp fetch_stream.cpp format_header.cpp metadata_index.cpp server_main.cpp summarize_receipt.cpp validate_report.cpp
TARGET  = metadata_index

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
