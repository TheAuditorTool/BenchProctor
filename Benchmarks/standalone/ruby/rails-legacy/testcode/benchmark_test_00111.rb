# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class FinalizeContractsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def finalize_contracts
    user_input = request.headers["Accept"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    unless user_input =~ /\A[a-zA-Z0-9_.%]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    processed = user_input
    pid = Process.spawn("ping -c 1 -- " + processed)
    _, status = Process.wait2(pid)
    render json: { exit_status: status.exitstatus }
  end
end
