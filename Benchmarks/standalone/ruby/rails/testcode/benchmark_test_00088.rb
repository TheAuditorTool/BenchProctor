# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReviewWarehousesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def review_warehouses
    user_input = (ActiveRecord::Base.lease_connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:review_warehouses"]))).to_s
    data = +""
    data << user_input.to_s
    peer_field_value = (request.headers["X-Cancel"] || "account").to_s
    sentence = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    section_part = sentence.fetch(peer_field_value.to_s, "/")
    session[:last_cancel] = section_part
    response.set_header("Location", data)
    head :found
  end

  def store_review_warehouses
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:review_warehouses", params[:draft].to_s]))
    render json: { saved: true }
  end
end
