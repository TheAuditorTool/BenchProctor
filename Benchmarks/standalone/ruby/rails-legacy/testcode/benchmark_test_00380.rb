# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"

class ReviewBranchesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def review_branches
    user_input = (params[:item] || {})[:value].to_s
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    unless data =~ /^[a-zA-Z0-9 _.%\-]+$/
      render json: { error: "invalid" }, status: 400
      return
    end
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + data.to_s) }
    render json: { logged: true }
  end
end
