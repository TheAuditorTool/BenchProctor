# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "open3"

class TransferExpensesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def transfer_expenses
    user_input = request.headers["X-Custom-Header"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    reader = -> { user_input.to_s.strip }
    data = reader.call
    unless %w[ls cat date whoami].include?(data.to_s)
      render json: { error: "forbidden" }, status: 400
      return
    end
    hosts = Open3.popen3(data.to_s) { |_stdin, stdout, _stderr, _wait| stdout.read }
    render json: { hosts: hosts }
  end
end
