CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lcurl -lpq -pthread
SOURCES = enrich_checkpoint.cpp enrich_summary.cpp escalation_raise.cpp format_batch.cpp merge_index.cpp prune_profile.cpp reconcile_report.cpp server_main.cpp verify_summary.cpp
TARGET  = escalation_raise

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
