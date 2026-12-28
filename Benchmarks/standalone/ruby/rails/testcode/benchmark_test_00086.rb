# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"
require "open3"

class TransferExpensesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def transfer_expenses
    user_input = cookies[:session_token].to_s
    data = Base64.decode64(user_input)
    unless data =~ /^[a-zA-Z0-9_.%]+$/
      render json: { error: "invalid" }, status: 400
      return
    end
    text, status = Open3.capture2("sh", stdin_data: "ping -c 1 -- " + data.to_s + "\n")
    render json: { output: text, exit_status: status.exitstatus }
  end
end
