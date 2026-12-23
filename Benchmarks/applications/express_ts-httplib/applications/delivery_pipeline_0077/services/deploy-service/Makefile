CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -pthread
SOURCES = deploy_run.cpp fetch_snapshot.cpp load_summary.cpp merge_header.cpp reconcile_batch.cpp rotate_schedule.cpp server_main.cpp summarize_header.cpp verify_schedule.cpp
TARGET  = deploy_run

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
