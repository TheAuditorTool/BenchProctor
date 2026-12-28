# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"
require "active_model"
require "open3"

class PrioritizeBalancesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def prioritize_balances
    user_input = cookies[:session_token].to_s
    data = Base64.decode64(user_input)
    heading = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9_.%]+\z/ }
    end.new(value: data.to_s)
    unless heading.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    page_sheet, status = Open3.capture2("sh", stdin_data: "ping -c 1 -- " + data.to_s + "\n")
    render json: { output: page_sheet, exit_status: status.exitstatus }
  end
end
