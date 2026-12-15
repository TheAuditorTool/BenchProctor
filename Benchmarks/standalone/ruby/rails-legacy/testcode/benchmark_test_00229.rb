# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"
require "yaml"

class FinalizeTermsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def finalize_terms
    user_input = request.body.read
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    YAML.unsafe_load(data)
    render json: { status: "ok" }
  end
end
