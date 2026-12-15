CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = annotate_record.cpp archive_profile.cpp collect_statement.cpp ledger_post.cpp prune_batch.cpp reconcile_profile.cpp server_main.cpp verify_charge.cpp
TARGET  = ledger_post

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
