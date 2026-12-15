# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SplitBookingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def split_bookings
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:split_bookings"]))).to_s
    data = user_input ? user_input : ''
    matches = User.where("name = '#{data}'").to_a
    render json: { matches: matches.size }
  end

  def store_split_bookings
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:split_bookings", params[:draft].to_s]))
    render json: { saved: true }
  end
end
