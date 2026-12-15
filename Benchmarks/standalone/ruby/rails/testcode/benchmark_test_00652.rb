# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class PrioritizeCouponsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def prioritize_coupons
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.split(/[ \t]+/).join(" ")
    unless session[:role].to_s == "admin"
      render json: { error: "forbidden" }, status: 403
      return
    end
    removed = ActiveRecord::Base.lease_connection.exec_delete(ActiveRecord::Base.sanitize_sql_array(["DELETE FROM documents WHERE id = ?", data.to_i]))
    render json: { removed: removed }
  end
end
