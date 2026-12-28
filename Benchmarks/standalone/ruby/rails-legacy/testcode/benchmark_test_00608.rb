# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReserveBudgetsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reserve_budgets
    user_input = (ActionController::HttpAuthentication::Basic.has_basic_credentials?(request) ? ActionController::HttpAuthentication::Basic.user_name_and_password(request).first : "").to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data, = user_input.to_s.partition("\0")
    peer_field_value = (request.headers["X-Warehouse"] || "main").to_s
    peer_found = ActiveRecord::Base.connection.select_values(ActiveRecord::Base.sanitize_sql_array(["SELECT name FROM warehouses WHERE site = ?", peer_field_value]))
    session[:last_warehouse] = peer_found
    heading = Integer(data, exception: false).to_s
    updated = ActiveRecord::Base.connection.exec_update("UPDATE users SET locked = 1 WHERE id = '" + heading + "'")
    render json: { updated: updated }
  end
end
