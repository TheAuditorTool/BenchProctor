CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = annotate_cart.cpp build_summary.cpp fetch_checkpoint.cpp promo_apply.cpp prune_checkpoint.cpp reconcile_schedule.cpp server_main.cpp verify_batch.cpp
TARGET  = promo_apply

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
