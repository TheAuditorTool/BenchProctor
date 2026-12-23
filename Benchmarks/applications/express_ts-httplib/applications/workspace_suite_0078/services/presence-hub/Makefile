CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = build_header.cpp export_record.cpp presence_track.cpp publish_report.cpp rotate_manifest.cpp server_main.cpp summarize_ledger.cpp verify_policy.cpp
TARGET  = presence_track

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
