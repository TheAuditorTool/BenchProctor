# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "open3"

class SubmitBadgesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def submit_badges
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input.dup.force_encoding("UTF-8").scrub
    output, status = Open3.capture2("sh", stdin_data: "ping -c 1 -- " + data.to_s + "\n")
    render json: { output: output, exit_status: status.exitstatus }
  end
end
