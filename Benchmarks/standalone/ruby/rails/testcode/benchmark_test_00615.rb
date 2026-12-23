# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class BatchExpensesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def batch_expenses
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = format("%<value>s", value: user_input)
    peer_field_value = (request.headers["X-Order"] || "asc").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    session[:last_order] = peer_field_value
    notice = Float(data, exception: false).to_s
    Object.new.instance_eval(notice.to_s)
    render json: { status: "ok" }
  end
end
