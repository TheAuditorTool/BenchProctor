# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "shellwords"
require "open3"

class DetailCreditsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def detail_credits
    user_input = (params[:item] || {})[:value].to_s
    tokens = user_input.split(',')
    data = tokens.join(' ')
    processed = Shellwords.escape(data)
    hosts = Open3.popen3("getent hosts -- " + processed.to_s) { |_stdin, stdout, _stderr, _wait| stdout.read }
    render json: { hosts: hosts }
  end
end
