# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class TrackWarehousesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def track_warehouses
    user_input = request.headers["Accept"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.gsub("\u0000", "")
    updated = ActiveRecord::Base.with_connection { |conn| conn.exec_update("UPDATE users SET locked = 1 WHERE " + conn.quote_column_name(data) + " = 1") }
    render json: { updated: updated }
  end
end
