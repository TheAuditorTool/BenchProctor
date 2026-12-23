CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = audit_schedule.cpp build_header.cpp capture_settle.cpp compact_digest.cpp load_checkpoint.cpp normalize_digest.cpp reconcile_batch.cpp server_main.cpp
TARGET  = capture_settle

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
