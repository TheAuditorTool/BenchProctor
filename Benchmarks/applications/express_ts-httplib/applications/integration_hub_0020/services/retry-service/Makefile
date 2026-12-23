CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = annotate_header.cpp merge_window.cpp normalize_connector.cpp prune_partner.cpp resolve_bundle.cpp retry_queue.cpp rotate_schedule.cpp server_main.cpp
TARGET  = retry_queue

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
