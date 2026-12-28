# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class BatchLeasesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def batch_leases
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:batch_leases"]))).to_s
    snapshot = lambda do |row_unit|
      row_unit.to_s.strip
    end
    data = snapshot.call(user_input)
    peer_field_value = (request.headers["X-Order"] || "asc").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    scope = Module.new
    result = scope.module_eval(data.to_s)
    render json: { order: peer_field_value, result: result.to_s }
  end

  def store_batch_leases
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:batch_leases", params[:draft].to_s]))
    render json: { saved: true }
  end
end
