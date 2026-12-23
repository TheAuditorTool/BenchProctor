# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class LockLocationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_locations
    user_input = (ActiveRecord::Base.with_connection { |item| item.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:lock_locations"])) }).to_s
    begin
      data = JSON.parse(user_input)['value'] || user_input
    rescue JSON::ParserError, TypeError
      data = user_input
    end
    Rails.cache.write("tenant:verified_name", data.to_s)
    render json: { status: "ok" }
  end

  def store_lock_locations
    ActiveRecord::Base.with_connection { |item| item.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:lock_locations", params[:draft].to_s])) }
    render json: { saved: true }
  end
end
