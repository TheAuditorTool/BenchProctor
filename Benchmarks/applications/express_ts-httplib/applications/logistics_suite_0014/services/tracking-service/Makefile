CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/libxml2 -I/usr/include/postgresql
LDLIBS  = -lpq -lxml2 -pthread
SOURCES = enrich_header.cpp enrich_record.cpp resolve_config.cpp resolve_header.cpp server_main.cpp summarize_bundle.cpp tracking_poll.cpp validate_threshold.cpp
TARGET  = tracking_poll

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
