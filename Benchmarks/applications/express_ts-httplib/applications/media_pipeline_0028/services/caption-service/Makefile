CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lxml2 -pthread
SOURCES = annotate_batch.cpp caption_extract.cpp prune_profile.cpp reconcile_profile.cpp resolve_digest.cpp rotate_schedule.cpp server_main.cpp summarize_snapshot.cpp
TARGET  = caption_extract

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
