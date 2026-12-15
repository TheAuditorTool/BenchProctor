CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = annotate_tenant.cpp app_db.cpp fetch_checkpoint.cpp job_schedule.cpp prune_batch.cpp publish_window.cpp resolve_index.cpp rotate_policy.cpp server_main.cpp
TARGET  = job_schedule

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
