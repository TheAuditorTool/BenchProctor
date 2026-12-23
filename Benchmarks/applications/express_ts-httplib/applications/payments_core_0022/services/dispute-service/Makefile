CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = annotate_mandate.cpp collect_record.cpp dispute_open.cpp prune_record.cpp render_batch.cpp render_payout.cpp rotate_manifest.cpp server_main.cpp
TARGET  = dispute_open

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
