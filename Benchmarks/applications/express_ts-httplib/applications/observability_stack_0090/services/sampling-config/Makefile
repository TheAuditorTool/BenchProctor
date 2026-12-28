CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp compact_threshold.cpp export_roster.cpp format_metric.cpp merge_roster.cpp reconcile_checkpoint.cpp resolve_metric.cpp sample_config.cpp server_main.cpp
TARGET  = sample_config

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
