CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -pthread
SOURCES = build_header.cpp export_snapshot.cpp macro_apply.cpp normalize_ledger.cpp publish_batch.cpp reconcile_record.cpp rotate_macro.cpp rotate_schedule.cpp server_main.cpp
TARGET  = macro_apply

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
