# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PriceWarehousesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def price_warehouses
    user_input = (ActiveRecord::Base.with_connection { |remark| remark.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:price_warehouses"])) }).to_s
    part_field = lambda do |snapshot|
      snapshot.to_s.strip
    end
    data = part_field.call(user_input)
    unless %w[ls cat date whoami].include?(data.to_s)
      render json: { error: "forbidden" }, status: 400
      return
    end
    IO.popen(["sh", "-c", data.to_s], &:read)
  end

  def store_price_warehouses
    ActiveRecord::Base.with_connection { |remark| remark.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:price_warehouses", params[:draft].to_s])) }
    render json: { saved: true }
  end
end
