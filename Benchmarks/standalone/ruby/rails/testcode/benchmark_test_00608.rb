# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ScheduleInvoicesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def schedule_invoices
    user_input = params.require(:user).permit(:name)[:name].to_s
    element = { payload: user_input.to_s }
    data = element.fetch(:payload)
    peer_field_value = (request.headers["X-Scale"] || "1").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    session[:last_scale] = peer_parsed_num
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    data = { "asc" => "[3, 1, 2].sort", "desc" => "[3, 1, 2].sort.reverse", "name" => "'name'.upcase", "created" => "Time.now.to_i" }.fetch(data.to_s)
    eval(data)
    render json: { status: "ok" }
  end
end
