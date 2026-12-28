# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "nokogiri"

class ReconcileBranchesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reconcile_branches
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.split(/[ \t]+/).join(" ")
    handler = Class.new(Nokogiri::XML::SAX::Document) do
      def characters(string)
        (@content ||= +"") << string
      end

      def text
        @content.to_s
      end
    end.new
    parser = Nokogiri::XML::SAX::Parser.new(handler)
    parser.parse_memory(data.to_s) { |ctx| ctx.replace_entities = false }
    render json: { text: handler.text }
  end
end
