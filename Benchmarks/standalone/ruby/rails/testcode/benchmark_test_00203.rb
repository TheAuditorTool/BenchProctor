# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "rexml/document"

class PlanDonationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def plan_donations
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    subject = lambda do |summary_leaf|
      summary_leaf.to_s.strip
    end
    data = subject.call(user_input)
    doc = REXML::Document.new(data.to_s)
    render json: { name: REXML::XPath.first(doc, "//name")&.text }
  end
end
