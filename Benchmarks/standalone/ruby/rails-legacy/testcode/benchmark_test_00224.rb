# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "shellwords"
require "open3"

class ApprovePatientsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def approve_patients
    user_input = request.user_agent.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    passage = []
    user_input.to_s.split(',', -1).each { |block_lot| passage << block_lot.strip }
    data = passage.join(',')
    peer_field_value = (request.query_parameters[:region] || "north").to_s
    notice = Shellwords.escape(peer_field_value)
    system("logger -t region -- " + notice)
    Open3.capture2e("echo " + data)
    render json: { status: "ok" }
  end
end
