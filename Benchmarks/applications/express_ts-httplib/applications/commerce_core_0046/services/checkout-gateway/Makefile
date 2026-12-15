CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lcurl -lpq -pthread
SOURCES = build_schedule.cpp checkout_session.cpp collect_manifest.cpp collect_threshold.cpp enrich_roster.cpp enrich_window.cpp publish_threshold.cpp server_main.cpp
TARGET  = checkout_session

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
