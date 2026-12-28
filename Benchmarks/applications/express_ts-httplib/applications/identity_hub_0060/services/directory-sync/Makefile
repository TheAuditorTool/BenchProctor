CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lxml2 -pthread
SOURCES = build_checkpoint.cpp build_report.cpp collect_ledger.cpp directory_sync.cpp fetch_summary.cpp resolve_threshold.cpp server_main.cpp verify_device.cpp
TARGET  = directory_sync

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
