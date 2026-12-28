# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "stringio"
require "erb"

class AssignProposalsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def assign_proposals
    user_input = request.query_parameters[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    item = lambda do |panel_entry|
      panel_entry.to_s.strip
    end
    data = item.call(user_input)
    peer_field_value = request.query_parameters[:heading].to_s
    unless peer_field_value.empty?
      render inline: "<h2><%= heading %></h2>", locals: { heading: peer_field_value }
      return
    end
    page = StringIO.new
    page.write("<section class=\"bio\">", ERB::Util.html_escape(data.to_s), "</section>")
    render html: (page.string).html_safe
  end
end
