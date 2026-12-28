CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -lrabbitmq -pthread
SOURCES = audit_append.cpp enrich_schedule.cpp fetch_checkpoint.cpp merge_flag.cpp merge_receipt.cpp normalize_quota.cpp prune_summary.cpp server_main.cpp
TARGET  = audit_append

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
