# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "open3"

class PriceGrantsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def price_grants
    user_input = (params[:item] || {})[:value].to_s
    data = user_input.gsub("\u0000", "")
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    snapshot, status = Open3.capture2("sh", stdin_data: "ping -c 1 -- " + data.to_s + "\n")
    render json: { output: snapshot, exit_status: status.exitstatus }
  end
end
