CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lcurl -lpq -pthread
SOURCES = collect_checkpoint.cpp enrich_schedule.cpp export_alert.cpp log_ship.cpp merge_trace.cpp reconcile_summary.cpp render_batch.cpp resolve_batch.cpp server_main.cpp
TARGET  = log_ship

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
