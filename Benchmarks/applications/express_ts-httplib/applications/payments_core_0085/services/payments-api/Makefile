CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lrabbitmq -lsqlite3 -pthread
SOURCES = annotate_schedule.cpp app_db.cpp build_batch.cpp collect_checkpoint.cpp collect_threshold.cpp payment_authorize.cpp render_roster.cpp render_summary.cpp resolve_manifest.cpp server_main.cpp
TARGET  = payment_authorize

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
