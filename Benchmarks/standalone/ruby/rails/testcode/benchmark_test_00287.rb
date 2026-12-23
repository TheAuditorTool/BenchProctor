# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ApproveCartsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def approve_carts
    user_input = request.body.read
    data = user_input.gsub("\u0000", "")
    peer_field_value = request.headers["X-Archived"].to_s
    if !peer_field_value.empty? && session[:role].to_s != "admin"
      render json: { error: "forbidden" }, status: 403
      return
    end
    archived = ActiveRecord::Base.with_connection { |conn| conn.exec_update(ActiveRecord::Base.sanitize_sql_array(["UPDATE documents SET owner = ? WHERE id = ?", "archive", data.to_i])) }
    render json: { archived: !peer_field_value.empty?, archived: archived }
  end
end
