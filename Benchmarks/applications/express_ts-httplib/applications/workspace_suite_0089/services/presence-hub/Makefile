CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lcurl -lxml2 -pthread
SOURCES = collect_document.cpp load_schedule.cpp presence_track.cpp publish_ledger.cpp rotate_document.cpp server_main.cpp summarize_report.cpp verify_schedule.cpp verify_window.cpp
TARGET  = presence_track

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
