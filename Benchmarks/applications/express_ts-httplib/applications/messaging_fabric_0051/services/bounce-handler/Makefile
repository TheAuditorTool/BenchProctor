CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lcurl -lpq -pthread
SOURCES = bounce_record.cpp build_delivery.cpp compact_summary.cpp fetch_index.cpp normalize_threshold.cpp prune_digest.cpp rotate_digest.cpp server_main.cpp summarize_batch.cpp
TARGET  = bounce_record

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
